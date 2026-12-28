import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ゴルダック",
		'zh-tw': "哥達鴨"
	},

	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "サイケこうせん",
			'zh-tw': "幻象光線"
		},

		effect: {
			ja: "相手のバトルポケモンをこんらんにする。",
			'zh-tw': "將對手的戰鬥寶可夢【混亂】。"
		},

		damage: 20,
		cost: ["Colorless"]
	}, {
		name: {
			ja: "なみのり",
			'zh-tw': "衝浪"
		},

		damage: 70,
		cost: ["Water", "Colorless"]
	}],

	weaknesses: [{
		type: "Lightning",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	description: { ja: "泳ぎの プロフェッショナル。 長い シッポを 巧みに くねらせ 丸々 ２日 泳いでいられる。" },
	evolveFrom: { ja: "コダック" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587787,
				tcgplayer: 595610,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595611 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [55]
}

export default card