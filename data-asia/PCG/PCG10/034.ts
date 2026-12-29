import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "サーナイト" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "キルリア" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "トランスシェイド" },
			effect: {
				ja: "このパワーは、自分の番に1回使うことができる。自分の山札から超エネルギーを1枚選び出し、自分のポケモンにつける。その後、そのエネルギーをつけたポケモンに、ダメージカウンターを2個のせる。山札を見た場合、その山札を切る。このポケモンが特殊状態なら、このパワーを使うことはできない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "エネバースト" },
			damage: "10×",
			cost: ["Psychic"],
			effect: { ja: "自分と相手のエネルギーの合計×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765709 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765709 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [282],
}

export default card
