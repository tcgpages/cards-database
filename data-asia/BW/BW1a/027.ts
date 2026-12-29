import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ゴチミル" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "催眠術で ポケモンや 人を 操る。 眠ったまま ゴチミルに 連れ去られる 昔話が 各地に 残っている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴチム" },

	attacks: [
		{
			name: { ja: "おうふくビンタ" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "サイケこうせん" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570017,
				tcgplayer: 600807,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570017,
				tcgplayer: 600807,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [575],
}

export default card
