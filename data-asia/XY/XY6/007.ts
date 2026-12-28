import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ドクケイル" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "襲われると 激しく 羽ばたいて 猛毒の 粉を まき散らす。 日が暮れると 行動を はじめる。" },
	stage: "Stage2",
	evolveFrom: { ja: "カラサリス" },

	attacks: [
		{
			name: { ja: "サイケこうせん" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ゆうやみどく" },
			damage: 80,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとねむりにする。" },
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
				cardmarket: 563616,
				tcgplayer: 603822,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563616,
				tcgplayer: 603822,
			},
		},
	],
	rarity: "Common",
	dexId: [269],
}

export default card
