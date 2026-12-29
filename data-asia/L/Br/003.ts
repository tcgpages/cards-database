import { Card } from "../../../interfaces"
import Set from "../Br"

const card: Card = {
	set: Set,
	name: { ja: "プラスル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "でんちゅうから でんきを すいとる。 からだに ためた でんきを ショートさせて おとを だす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からカードを2枚引く。" },
		},
		{
			name: { ja: "でんげき" },
			damage: 20,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669906,
				tcgplayer: 609447,
			},
		},
	],
	rarity: "None",
	dexId: [311],
}

export default card
