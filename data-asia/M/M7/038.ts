import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ゴーリキー" },
	illustrator: "Tomoki Sone",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "片手で ダンプカーを 持ち上げる パワーを 活かして 人の かわりに 力仕事を 手伝う ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワンリキー" },

	attacks: [
		{
			name: { ja: "げんこつ" },
			damage: 30,
			cost: ["Fighting"],
		},
		{
			name: { ja: "ぶちかます" },
			damage: 80,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735203 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [67],
}

export default card
