import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ウオノラゴン" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],

	description: { ja: "ずば抜けた 脚力と 顎の 力で 古代では 無敵だったが 獲物を 獲り尽くし 絶滅した。" },
	stage: "Stage1",
	evolveFrom: { ja: "めずらしい化石" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "げんしのおきて" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手は手札からポケモンを出して進化させられない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 120,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568733 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [882],
}

export default card
