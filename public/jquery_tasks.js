//1. Выбрать элемент с атрибутом **id="rootID"** и добавить класс **"rootClass"**
$('#rootID').addClass('rootClass');

//2. Выбрать все дочерние элементы с атрибутом **class="someClassName"** у элемента с атрибутом **id="rootID"** на первом уровне вложенности
$('#rootID').children('.someClassName');

//3. Выбрать все дочерние элементы с атрибутом **class="someClassName"** у элемента с атрибутом **id="rootID"** на любом уровне вложенности
$('#rootID').find('.someClassName');

//4. Выбрать элементы с атрибутом **class="someClassName"** и аттрибутом **oid = "newDoc"**
$('.someClassName[oid="newDoc"]');

//5. Выбрать последний дочерний элемент с атрибутом **class="someClassName"** у элемента с атрибутом **id="rootID"** и заменить текст в параграфе (p) на "Последняя строка"
$('#rootID').find('.someClassName').last().find('p').text('Последняя строка');
