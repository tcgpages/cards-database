import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "おかいものピカチュウ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "グッドチョイス" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から3枚見て、その中の1枚を手札に加える。残りのカードは山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "でんきショック" },
			damage: 30,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 608618,
				cardmarket: 566219,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
