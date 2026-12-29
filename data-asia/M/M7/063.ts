import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ビブラーバ" },
	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 90,
	types: ["Dragon"],

	description: { ja: "翅を 激しく 振動させて 超音波を 発生。 気絶した 獲物を 消化液で 溶かす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナックラー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ふるえるはね" },
			effect: { ja: "このカードが手札にあるなら、自分の番に1回使えて、使ったなら、このカードをトラッシュする。自分の山札を上から1枚見て、もとにもどす。" },
		},
	],

	attacks: [
		{
			name: { ja: "すなしぶき" },
			damage: 60,
			cost: ["Grass", "Fighting"],
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735228 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [329],
}

export default card
