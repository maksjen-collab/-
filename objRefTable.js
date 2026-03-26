const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Plugins.Touch,
		C3.Plugins.Text,
		C3.Plugins.TiledBg,
		C3.Plugins.Button,
		C3.Plugins.Audio,
		C3.Plugins.System.Cnds.OnLayoutStart,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Touch.Cnds.OnTapGestureObject,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Sprite.Acts.SetPos,
		C3.Plugins.Touch.Exps.X,
		C3.Plugins.Touch.Exps.Y,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.Sprite.Acts.SetScale,
		C3.Plugins.Sprite.Acts.SetSize,
		C3.Plugins.Sprite.Acts.SetVisible,
		C3.Plugins.Audio.Acts.Play,
		C3.Plugins.Button.Cnds.OnClicked,
		C3.Plugins.System.Cnds.CompareVar,
		C3.Plugins.System.Acts.SubVar,
		C3.Plugins.System.Acts.SetVar,
		C3.Plugins.Sprite.Cnds.IsVisible
	];
};
self.C3_JsPropNameTable = [
	{Танк: 0},
	{Тач: 0},
	{Металл: 0},
	{ТайловыйФон: 0},
	{Улучш1: 0},
	{Цена1: 0},
	{Спрайт: 0},
	{Аудио: 0},
	{Стулучштанк: 0},
	{Урон: 0}
];

self.InstanceType = {
	Танк: class extends self.ISpriteInstance {},
	Тач: class extends self.IInstance {},
	Металл: class extends self.ITextInstance {},
	ТайловыйФон: class extends self.ITiledBackgroundInstance {},
	Улучш1: class extends self.IButtonInstance {},
	Цена1: class extends self.ITextInstance {},
	Спрайт: class extends self.ISpriteInstance {},
	Аудио: class extends self.IInstance {}
}