import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "ベロリンガ" },
	illustrator: "MPC Film",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "長い ベロで なんでも ベロリと 舐めて 確かめている。 舐められた 部分を 放っておくと かぶれるぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんぞくベロベロ" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596461 },
		},
	],
	regulationMark: "C",
	rarity: "Common",
	dexId: [108],
}

export default card
