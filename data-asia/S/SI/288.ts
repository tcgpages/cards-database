import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "オーロンゲ",
		'zh-tw': "長毛巨魔"
	},

	illustrator: "DOM",
	category: "Pokemon",
	hp: 160,
	types: ["Darkness"],
	stage: "Stage2",

	attacks: [{
		name: {
			ja: "ロンゲシュート",
			'zh-tw': "長毛射擊"
		},

		effect: {
			ja: "相手のポケモン1匹に、このポケモンについている悪エネルギーの数×30ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
			'zh-tw': "對手的1隻寶可夢，受到這隻寶可夢身上附加的【惡】能量的數量×30點傷害。[在備戰區不計算弱點・抵抗力。]"
		},

		cost: ["Darkness"]
	}, {
		name: {
			ja: "やみのキバ",
			'zh-tw': "暗之牙"
		},

		damage: 110,
		cost: ["Darkness", "Colorless"]
	}],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	description: { ja: "髪の毛を 全身に 巻きつけると 筋力が アップ。 カイリキーを ねじ伏せる パワーを 発揮する。" },
	evolveFrom: { ja: "ギモー" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587998,
				tcgplayer: 595870,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595871 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [861]
}

export default card