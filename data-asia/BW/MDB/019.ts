import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "ダブラン" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "２つに 分裂した 脳みそが 同じことを 考えたとき 最大パワーが 発揮される。" },
	stage: "Stage1",
	evolveFrom: { ja: "ユニラン" },

	attacks: [
		{
			name: { ja: "じこさいせい" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。このポケモンのHPをすべて回復する。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604793,
				cardmarket: 568215,
			},
		},
	],
	rarity: "None",
	dexId: [578],
}

export default card
