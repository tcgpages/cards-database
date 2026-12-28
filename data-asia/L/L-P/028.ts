import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ヤドン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "シッポの さきから あまみが にじみでている。 えいようは ないが かんでいると しあわせな きぶん。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "わいわいパーティー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から5枚見て、その中のポケモンを好きなだけ選び、ベンチに出す。残りのカードは山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "みずかけ" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 608567,
				cardmarket: 566104,
			},
		},
	],
	rarity: "Promo",
	dexId: [79],
}

export default card
