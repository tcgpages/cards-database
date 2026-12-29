import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "アゲハント" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "長細い 口を 突き刺して 相手の 体液を 吸い取る。 攻撃的な 性格。" },
	stage: "Stage2",
	evolveFrom: { ja: "カラサリス" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "きせきのりんぷん" },
			effect: { ja: "このポケモンは、相手の「ポケモンEX」からワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ふきとばし" },
			damage: 80,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、相手のバトルポケモンをベンチポケモンと入れ替えてよい。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563614,
				tcgplayer: 603813,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563614,
				tcgplayer: 603813,
			},
		},
	],
	rarity: "Rare",
	dexId: [267],
}

export default card
