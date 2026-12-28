import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "インテレオンVMAX" },
	illustrator: "Kazuma Koda",
	category: "Pokemon",
	hp: 320,
	types: ["Water"],
	stage: "VMAX",
	evolveFrom: { ja: "インテレオンV" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ダブルシューター" },
			effect: { ja: "自分の番に、自分の手札から水エネルギーを1枚トラッシュするなら、1回使える。相手のベンチポケモン2匹に、それぞれダメカンを2個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "キョダイウズマキ" },
			damage: "70+",
			cost: ["Water", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについているエネルギーを1個選び、手札にもどす。その場合、70ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 593954 },
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [818],
}

export default card
