import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "サンダース" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "肺の 中に 電気を 生み出す 器官が ある。 吐息に 混ざって 電気の 音が バチバチ聞こえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "でんじウォール" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手は手札からエネルギーをポケモンにつけるたび、そのポケモンにダメカンを2個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "10まんボルト" },
			damage: 90,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを、すべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598376,
				cardmarket: 470054,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [135],
}

export default card
