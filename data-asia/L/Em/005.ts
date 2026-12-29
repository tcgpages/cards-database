import { Card } from "../../../interfaces"
import Set from "../Em"

const card: Card = {
	set: Set,
	name: { ja: "メタグロス" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "メタング" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "サイコフロート" },
			effect: { ja: "自分のバトルポケモンに超エネルギーがついているなら、そのポケモンのにげるエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "はどうほう" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ダブルレッグハンマー" },
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "相手のベンチポケモン2匹に、それぞれ40ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669158,
				tcgplayer: 608718,
			},
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 608718 },
		},
	],
	rarity: "None",
	dexId: [376],
}

export default card
