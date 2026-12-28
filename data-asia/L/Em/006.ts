import { Card } from "../../../interfaces"
import Set from "../Em"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチ" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ほしくずのうた" },
			effect: {
				ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。コインを3回投げ、オモテの数ぶんの超エネルギーを、自分のトラッシュから選び、このポケモンにつける。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "タイムホロウ" },
			cost: ["Psychic"],
			effect: { ja: "このポケモンについているエネルギーの数ぶんまで、相手のまたはポケモンを選び、それぞれ1進化ぶん退化させる。退化のためにはがしたカードは、相手の手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 669159 },
		},
	],
	rarity: "None",
	dexId: [385],
}

export default card
