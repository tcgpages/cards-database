import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ヘラクロス" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "じまんのツノを あいての おなかの したに ねじこみ いっきに もちあげ ぶんなげてしまう ちからもち。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "グリーンドロー" },
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分の場の草ポケモンの数ぶん、自分の山札からカードを引く。" },
		},
		{
			name: { ja: "にどずつき" },
			damage: "30+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669926,
				tcgplayer: 608014,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669926 },
		},
	],
	rarity: "Uncommon",
	dexId: [214],
}

export default card
