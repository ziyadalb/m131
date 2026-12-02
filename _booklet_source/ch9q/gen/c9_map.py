# Chapter 9 quiz booklet, page 1: how to finish it in an hour, which card a question belongs to, and every exercise 9.1 to 9.43.
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from h5 import *
from qh import ar_ok, cells

REG = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'reg.json'), encoding='utf-8'))

FIND = [('«المجال» أو «المدى» أو «المعكوس»', r'\(\text{dom}(R)\), \(\text{range}(R)\), \(R^{-1}\)', 'العلاقة والمعكوس', 'c1'),
        ('«أي الخصائص عندها؟» والأزواج مكتوبة', r'\(R = \{(a, a), (a, b), \ldots\}\)', 'الخصائص بالأزواج', 'c2'),
        ('نفس السؤال، بس العلاقة بقاعدة على الأعداد', r'\(a \rel b\) if \(|a - b| \le 2\)', 'الخصائص بقاعدة', 'c3'),
        ('«أعط مثال لعلاقة…» أو «كم علاقة…»', 'Give an example of a relation …', 'كوّن مثال', 'c4'),
        ('علاقة تكافؤ بالأزواج، أو فئات معطاة', r'distinct equivalence classes, What is \(R\)?', 'الفئات والتجزئة', 'c5'),
        ('«أثبت إنها تكافؤ» والعلاقة بقاعدة', r'Prove that \(R\) is an equivalence relation.', 'أثبت التكافؤ', 'c6'),
        ('«أثبت إذا… فإن…» بدون أرقام، أو تقاطع واتحاد', r'Prove that if \(a \rel b\), …, then …', 'براهين عامة', 'c7'),
        ('«فئتين متساويتين» أو «تجزئة»', r'\([a] = [b]\) if and only if \(a \rel b\)', 'نظريات 9.4', 'c8')]

def find_table():
    out = '  <table class="t"><tr><th>لو شفت في السؤال</th><th>الكلمة بالإنجليزي</th><th>البطاقة</th></tr>'
    for a, b, c, d in FIND:
        out += ('<tr><td>' + ar_ok(a) + '</td><td style="direction:ltr;text-align:left;font-family:var(--en)">' + b + '</td>'
                '<td><a class="lnk" href="#' + d + '"><b>' + d[1] + '. ' + ar_ok(c) + '</b></a> ' + ref(d) + '</td></tr>')
    return out + '</table>\n'

SECS = [('9.1', 'العلاقة', range(1, 11), False), ('9.2', 'الخصائص', range(11, 24), True),
        ('9.3', 'التكافؤ', range(24, 36), True), ('9.4', 'الفئات والتجزئة', range(36, 44), True)]

def index():
    out = ('    <div class="legend"><span class="chip k-w">محلول في البطاقة</span><span class="chip k-q">دورك: حله وشيّك</span>'
           '<span class="chip k-k">نفس الطريقة: اقرأ جوابه</span></div>\n')
    for s, name, rg, star in SECS:
        out += '    <div class="isec"><div class="nm">' + s + ' ' + name + (' <span class="st9">★</span>' if star else '') + '</div><div class="chips">'
        for i in rg:
            num = '9.%d' % i
            kind, target = REG[num]
            out += '<a class="chip k-' + kind + '" href="#' + target + '"><b>' + num + '</b>' + ref(target) + '</a>'
        out += '</div></div>\n'
    return out

PLAN = cells([
    ('1. القاموس والجمل الجاهزة: 3 دقايق، وعليها يمشي كل شي.', None),
    ('2. البطاقات الثمان: 4 دقايق لكل وحدة. اقرأ الخطوات، وبعدين التمرين المحلول سطر سطر.', None),
    ('3. «دورك»: 25 دقيقة. حل وشيّك من زر «الحل». لو ضاق الوقت، حل بس اللي في البطاقات اللي عليها نجمة.', None),
    ('4. «نفس الطريقة» في آخر البطاقة: لا تحلها، اقرأ جوابها المختصر قبل الكويز.', None)], 'plan')

MAP = '''<section class="page cover" id="p-map">
  <div class="hdr"><span class="u">131 ريض · الفصل 9 · كويز العلاقات</span><span class="pn"></span></div>
  <div>
    <p class="kicker">الأقسام من 9.1 إلى 9.4 · تمارين الكتاب من 9.1 إلى 9.43 كلها</p>
    <h1>ملخص الفصل 9</h1>
    <p class="sub">''' + ar_ok('الدكتور يفتح تمارين الكتاب ويختار منها. هنا التمارين كلها مقسومة على 8 طرق، ولكل طريقة بطاقة: تعرف السؤال من وين، والخطوات، وتمرين من الكتاب محلول سطر سطر، و«دورك» تحله وتشيّك. والتمارين اللي طريقتها تتكرر شلتها من التدريب، وجوابها مختصر في الآخر.') + '''</p>
  </div>
''' + box('كيف تخلصه في ساعة', '    <div class="ex2">' + PLAN + '</div>\n') + box('وش النوع؟', find_table()) + box('كل التمارين: اضغط الرقم يوديك لحله', index()) + '''</section>
'''

save('b_map.html', [MAP])
