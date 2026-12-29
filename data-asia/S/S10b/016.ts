import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,

	name: {
		ja: "カメール",
		'zh-tw': "卡咪龜"
	},

	illustrator: "kurumitsu",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: {
		ja: "長生きの シンボルと されている。 甲羅に 苔が ついているのは とくに 長生きの カメールだ。",
		'zh-tw': "被視為長壽的象徵。如果卡咪龜的殼上長著苔蘚，那就代表牠已經活了非常久。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "みずでっぽう",
			'zh-tw': "水槍"
		},

		damage: 30,
		cost: ["Water"]
	}, {
		name: {
			ja: "ハイドロポンプ",
			'zh-tw': "水炮"
		},

		effect: {
			ja: "このポケモンについている水エネルギーの数×10ダメージ追加。",
			'zh-tw': "增加這隻寶可夢身上附加的【水】能量的數量×10點傷害。"
		},

		damage: "50+",
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "F",
	evolveFrom: { ja: "ゼニガメ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 576746 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [8]
}

export default card