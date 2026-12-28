import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "デンリュウ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 140,
	types: ["Lightning"],
	stage: "Stage2",
	evolveFrom: { ja: "モココ" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かんでん" },
			effect: { ja: "相手が、手札のエネルギーをポケモンに1枚つけるたび、そのポケモンにダメカンを1個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "いなずまクラッシュ" },
			damage: "40+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。ウラなら、相手のバトルポケモンについているエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669948,
				tcgplayer: 608036,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669948 },
		},
	],
	rarity: "Rare PRIME",
	dexId: [181],
	suffix: "Prime",
}

export default card
