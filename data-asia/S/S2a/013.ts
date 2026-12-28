import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ウルガモス" },
	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "燃え盛る 炎の繭から 生まれ 寒さに 苦しむ人や ポケモンを 救ったという 伝説が ある。" },
	stage: "Stage1",
	evolveFrom: { ja: "メラルバ" },

	attacks: [
		{
			name: { ja: "きずあぶり" },
			damage: 80,
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンにダメカンがのっていないなら、このワザは失敗。" },
		},
		{
			name: { ja: "ほのおのつばさ" },
			damage: 110,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570286 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [637],
}

export default card
