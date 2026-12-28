import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "コノハナ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "タネボー" },
	level: 25,

	attacks: [
		{
			name: { ja: "めくらまし" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "だましうち" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、そのポケモンの弱点・抵抗力・すべての効果に関係なく、30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678137,
				tcgplayer: 607157,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678137,
				tcgplayer: 607157,
			},
		},
	],
	rarity: "Common",
	dexId: [274],
}

export default card
