import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ポンチョを着たピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "ほっぺたの 両側に 小さい 電気袋を 持つ。 ピンチのときに 放電する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "メガごっこ" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札からM進化ポケモンを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "トリプルスパーク" },
			damage: "30×",
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "コインを3回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602179,
				cardmarket: 554093,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
