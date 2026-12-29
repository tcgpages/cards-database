import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "リザードンVSTAR" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 280,
	types: ["Fire"],
	stage: "VSTAR",
	evolveFrom: { ja: "リザードンV" },

	attacks: [
		{
			name: { ja: "ばくれつファイヤー" },
			damage: "130+",
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンにダメカンがのっているなら、100ダメージ追加。" },
		},
		{
			name: { ja: "スターブレイズ" },
			damage: 320,
			cost: ["Fire", "Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。［対戦中、自分はVSTARパワーを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681829,
				tcgplayer: 594017,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [6],
}

export default card
