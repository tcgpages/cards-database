import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "クワガノンV" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 210,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "パラライズボルト" },
			damage: 50,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "次の相手の番、相手は手札からグッズを出して使えない。" },
		},
		{
			name: { ja: "ちょうでんじほう" },
			damage: 190,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570298 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [738],
}

export default card
