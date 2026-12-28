import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ピッピ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "人気だが 数が 少ないので 貴重。 むやみに 見せびらかすと 泥棒に 狙われるぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みちびく" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札にあるサポートを1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Fairy"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598378,
				cardmarket: 470064,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [35],
}

export default card
