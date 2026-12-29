import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ゴウカザル" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "あたまで もえる ほのおの ように はげしい せいかくの ポケモン。すばやさでは だれにも まけない。" },
	stage: "Stage2",
	evolveFrom: { ja: "モウカザル" },
	level: "46",

	attacks: [
		{
			name: { ja: "マッハパンチ" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
		{
			name: { ja: "メガブラボー" },
			damage: "40×",
			cost: ["Fire"],
			effect: { ja: "自分の炎エネルギーをすべてトラッシュし、トラッシュしたエネルギー×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 690691 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690691,
				tcgplayer: 609357,
			},
		},
	],
	rarity: "None",
	dexId: [392],
}

export default card
