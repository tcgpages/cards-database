import { Card } from "../../../interfaces"
import Set from "../XYB"

const card: Card = {
	set: Set,
	name: { ja: "ディアルガEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Metal"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "クロノワインド" },
			damage: 60,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた「ポケモンEX」は、ワザが使えない。" },
		},
		{
			name: { ja: "フルメタルインパクト" },
			damage: 150,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている鋼エネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801880,
				tcgplayer: 605119,
			},
		},
	],
	rarity: "None",
	dexId: [483],
}

export default card
