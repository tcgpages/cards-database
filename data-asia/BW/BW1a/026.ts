import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ゴチム" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "リボンのような 触角で サイコパワーを 増幅させる。 なにかを じっと 見つめている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みつめる" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "おうふくビンタ" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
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
				cardmarket: 570016,
				tcgplayer: 600805,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570016,
				tcgplayer: 600805,
			},
		},
	],
	rarity: "Common",
	dexId: [574],
}

export default card
