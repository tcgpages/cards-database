import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "コドラ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "鋼の よろいを 岩に ぶつけた ときに 出る 火花の 大きさで 強さを アピールする 習性。" },
	stage: "Stage1",
	evolveFrom: { ja: "ココドラ" },

	attacks: [
		{
			name: { ja: "はねとばす" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージ追加。" },
		},
		{
			name: { ja: "つきたおし" },
			damage: 50,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570326 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [305],
}

export default card
