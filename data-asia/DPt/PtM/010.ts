import { Card } from "../../../interfaces"
import Set from "../PtM"

const card: Card = {
	set: Set,
	name: { ja: "ディアルガ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],
	stage: "Basic",
	level: 63,

	attacks: [
		{
			name: { ja: "タイムシフト" },
			cost: ["Metal"],
			effect: { ja: "自分の山札から、自分の手札が6枚になるようにカードを引く。" },
		},
		{
			name: { ja: "ダイヤブラスト" },
			damage: "60+",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676438,
				tcgplayer: 607908,
			},
		},
	],
	rarity: "None",
	dexId: [483],
}

export default card
