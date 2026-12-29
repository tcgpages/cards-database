import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ムウマージGL" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Basic",
	level: 26,

	attacks: [
		{
			name: { ja: "サイコリムーブ" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、相手のエネルギーをすべてトラッシュ。" },
		},
		{
			name: { ja: "おんねん" },
			damage: "20+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手プレイヤーがすでにとったサイドの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678126,
				tcgplayer: 607175,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678126 },
		},
	],
	rarity: "Holo Rare",
	dexId: [429],
	suffix: "SP",
}

export default card
