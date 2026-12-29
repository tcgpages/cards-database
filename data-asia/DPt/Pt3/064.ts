import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "アブソルG" },
	illustrator: "Yusuke Ishikawa",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],
	stage: "Basic",
	level: 59,

	attacks: [
		{
			name: { ja: "だましうち" },
			cost: ["Darkness"],
			effect: { ja: "相手のポケモン1匹に、そのポケモンの弱点・抵抗力・すべての効果に関係なく、20ダメージ。" },
		},
		{
			name: { ja: "はめつのしらせ" },
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーをすべて、自分の手札にもどす。次の相手の番の終わりに、このワザを受けた相手はきぜつする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677615,
				tcgplayer: 607399,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677615 },
		},
	],
	rarity: "Holo Rare",
	dexId: [359],
	suffix: "SP",
}

export default card
