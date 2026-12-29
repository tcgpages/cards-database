import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ミュウ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 40,
	types: ["Psychic"],

	description: { ja: "今でも 幻の ポケモンと いわれる。 その姿を 見たものは 全国でも ほとんど いない。" },
	stage: "Basic",
	level: 8,

	abilities: [
		{
			type: "Ability",
			name: { ja: "ニュートラルシールド" },
			effect: { ja: "このポケモンは、相手の進化ポケモンからワザのダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ねんりき" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562507,
				tcgplayer: 606126,
			},
		},
	],
	rarity: "Rare",
	dexId: [151],
}

export default card
