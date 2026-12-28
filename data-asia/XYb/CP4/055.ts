import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "ソーナンスBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Psychic"],
	stage: "BREAK",
	evolveFrom: { ja: "ソーナンス" },

	attacks: [
		{
			name: { ja: "そっくりがえし" },
			cost: ["Psychic", "Colorless"],
			effect: {
				ja: "このポケモンについているエネルギーをすべてトラッシュする。次の相手の番、このポケモンがワザのダメージを受けたとき、受けたダメージと同じ数ぶんのダメカンを、ワザを使ったポケモンにのせる。",
			},
		},
	],

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562734,
				tcgplayer: 605552,
			},
		},
	],
	rarity: "None",
	dexId: [202],
}

export default card
