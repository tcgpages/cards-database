import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "トドゼルガex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "トドグラー" },
	suffix: "ex",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "フリージングブレス" },
			effect: {
				ja: "このパワーは、自分の番に、このカードを手札から出して、自分のポケモンを進化させたとき、1回使うことができる。次の相手の番、相手プレイヤーは、手札から「トレーナーのカード」を出して、使うことができない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ぶちこわす" },
			damage: "70+",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "場に「スタジアム」があるなら、20ダメージを追加し、その「スタジアム」をトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765697 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765697 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [365],
}

export default card
