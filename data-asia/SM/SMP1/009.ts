import { Card } from "../../../interfaces"
import Set from "../SMP1"

const card: Card = {
	set: Set,
	name: { ja: "ルガルガンGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "イワンコ" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "かみくだく" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを、1個トラッシュする。" },
		},
		{
			name: { ja: "アクセルロック" },
			damage: 120,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
		{
			name: { ja: "ガルファングGX" },
			damage: 200,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを、2個トラッシュする。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 565130,
				tcgplayer: 597528,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [745],
}

export default card
