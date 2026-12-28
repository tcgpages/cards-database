import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ドータクン" },
	illustrator: "Scav",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: { ja: "別世界への 穴を 開けて そこから 雨を 降らしていた。 そのため 豊作の神 とされる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドーミラー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "まもりのかね" },
			effect: { ja: "このポケモンがいるかぎり、自分のポケモン全員が、相手のポケモンから受けるワザのダメージは「-10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ヘビーインパクト" },
			damage: 50,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801325,
				tcgplayer: 630236,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [437],
}

export default card
