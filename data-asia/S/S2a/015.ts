import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ファイアロー" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],

	description: { ja: "とりポケモンが 主な 獲物。 急接近からの 力強い キックで 地面に 叩き落す。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヒノヤコマ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "しゃくねつのはね" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンをやけどにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "おんそくひこう" },
			damage: 120,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570288 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [663],
}

export default card
