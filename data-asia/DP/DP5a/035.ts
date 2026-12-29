import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ブーピッグ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "くろしんじゅで サイコパワーを ぞうふくさせる。ふしぎな ステップで あいての こころを あやつる。" },
	stage: "Stage1",
	evolveFrom: { ja: "バネブー" },
	level: 36,

	attacks: [
		{
			name: { ja: "ふしぎなステップ" },
			cost: [],
			effect: { ja: "相手をこんらんにする。このこんらんでのせるダメージカウンターの数は6個になる。" },
		},
		{
			name: { ja: "おしつぶす" },
			damage: "20×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分のエネルギー×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698484,
				tcgplayer: 606904,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698484,
				tcgplayer: 606904,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [326],
}

export default card
