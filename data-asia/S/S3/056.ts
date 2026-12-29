import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ガラル タチフサグマ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 170,
	types: ["Darkness"],

	description: { ja: "凄まじい 声量を もつ。 シャウトとともに 威嚇するさまは ブロッキングと 呼ばれている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ガラル マッスグマ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "バッドルーラー" },
			effect: { ja: "自分の番に1回使える。相手は相手自身の手札を、4枚になるようにトラッシュする。" },
		},
	],

	attacks: [
		{
			name: { ja: "ナックルインパクト" },
			damage: 180,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568762 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [862],
}

export default card
