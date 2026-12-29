import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ロコン" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "マイナス５０度の 冷気を 吐く。 アローラの老人は ケオケオという 昔の 名前で 呼ぶことも。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みちしるべ" },
			cost: [],
			effect: { ja: "自分の山札にあるポケモンを2枚まで、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "スノーアイス" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598370,
				cardmarket: 470024,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [37],
}

export default card
