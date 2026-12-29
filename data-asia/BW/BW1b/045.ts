import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "タブンネ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "けたはずれの 聴力を 持つ。 かすかな 音で まわりの 様子を レーダーのように キャッチする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "パワフルビンタ" },
			damage: "40×",
			cost: ["Colorless"],
			effect: { ja: "このポケモンについているエネルギーの数ぶんコインを投げ、オモテの数×40ダメージ。" },
		},
		{
			name: { ja: "いやしのはどう" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のポケモンを1匹選び、HPを「50」回復する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569979,
				tcgplayer: 600846,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569979,
				tcgplayer: 600846,
			},
		},
	],
	rarity: "Common",
	dexId: [531],
}

export default card
