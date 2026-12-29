import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "火消し姿のピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "電気を 溜める 性質。 時々 思い切り 放電 しないと ストレスを 感じる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しょうか" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンについている炎エネルギーを、1個トラッシュする。" },
		},
		{
			name: { ja: "でんこうせっか" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598286,
				cardmarket: 469589,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [25],
}

export default card
