import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "フラエッテ",
		'zh-tw': "花葉蒂"
	},

	illustrator: "chibi",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: {
		ja: "自分の パワーを 花に 与え 心を こめて 世話を する。 花壇を 荒らすものは 許さない。",
		'zh-tw': "會把自己的力量分給花，用心地加以照料。絕不會原諒破壞花壇的傢伙。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "ようせいのかぜ",
			'zh-tw': "妖精之風"
		},

		damage: 20,
		cost: ["Psychic"]
	}, {
		name: {
			ja: "ダブルスピン",
			'zh-tw': "雙重旋轉"
		},

		effect: {
			ja: "コインを2回投げ、オモテの数×50ダメージ。",
			'zh-tw': "擲2次硬幣，造成正面出現的次數×50點傷害。"
		},

		damage: "50×",
		cost: ["Psychic", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "フラベベ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570501 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [670]
}

export default card