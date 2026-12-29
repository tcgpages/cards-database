import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ラプラス" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "優しい 心の 持ち主。 めったに 争わないため たくさん 捕まえられ 数が 減った。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かいゆう" },
			cost: ["Water"],
			effect: { ja: "コインを3回投げ、オモテの数ぶん、自分のトラッシュから水エネルギーを選び、ベンチポケモンに好きなようにつける。" },
		},
		{
			name: { ja: "ハイドロポンプ" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 564445 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564445 },
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [131],
}

export default card
