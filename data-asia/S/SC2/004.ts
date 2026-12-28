import { Card } from "../../../interfaces"
import Set from "../SC2"

const card: Card = {
	set: Set,
	name: { ja: "ジガルデ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: { ja: "生態系を 脅かす ものと 戦うとき 更に 強力な 姿に 変化すると いわれる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "パワーブラスト" },
			damage: 130,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている闘エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 594289 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [718],
}

export default card
