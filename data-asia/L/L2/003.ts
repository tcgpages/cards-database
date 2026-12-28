import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ラフレシア" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "せかいいち おおきな はなびらは あるくたびに ゆれて たいりょうの どくかふんを ばらまいてしまう。" },
	stage: "Stage2",
	evolveFrom: { ja: "クサイハナ" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "アレルギーフラワー" },
			effect: { ja: "おたがいのプレイヤーは、手札から「グッズ」を出して使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "げんわくかふん" },
			damage: "50+",
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。ウラなら、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669000,
				tcgplayer: 608797,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669000 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669000 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669000 },
		},
	],
	rarity: "Rare",
	dexId: [45],
}

export default card
