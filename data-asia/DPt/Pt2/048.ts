import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "カイリキーGL" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],
	stage: "Basic",
	level: 64,

	attacks: [
		{
			name: { ja: "ふりおろす" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手が進化しているなら、20ダメージを追加。" },
		},
		{
			name: { ja: "つまみだす" },
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手と相手についているすべてのカードを、相手プレイヤーの山札にもどし、切る。（相手のベンチポケモンがいないなら、このワザは失敗。）" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678128,
				tcgplayer: 607211,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678128,
				tcgplayer: 607211,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [68],
	suffix: "SP",
}

export default card
