import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "ヒドイデ" },
	illustrator: "Nakano Satoshi",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "頭に ある 毒トゲで 獲物を ズブリ。 弱ったところを １０本の 触手で 捕らえ 止めを 刺す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "トゲトゲタッチ" },
			damage: 30,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 561343,
				tcgplayer: 598631,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [747],
}

export default card
