import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "サダイジャV" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 220,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "すなぐらい" },
			damage: 30,
			cost: ["Fighting"],
			effect: { ja: "自分のトラッシュから闘エネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "サンドブレス" },
			damage: 220,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570229 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [844],
}

export default card
