import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "バタフリー" },
	illustrator: "Taira Akitsu",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "こまかく 速く 羽ばたいたら 猛毒の りんぷんが 風に のって 飛んでくるぞ。" },
	stage: "Stage2",
	evolveFrom: { ja: "トランセル" },

	attacks: [
		{
			name: { ja: "パニックどく" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをどくとやけどとこんらんにする。" },
		},
		{
			name: { ja: "カッターウインド" },
			damage: 80,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570186 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [12],
}

export default card
