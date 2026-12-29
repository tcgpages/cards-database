import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ジュプトル" },
	illustrator: "Tomoaki Imakuni",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "キモリ" },
	level: 28,

	attacks: [
		{
			name: { ja: "みきり" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "スライスブレード" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676139,
				tcgplayer: 607683,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676139 },
		},
	],
	rarity: "Uncommon",
	dexId: [253],
}

export default card
