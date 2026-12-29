import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "チャーレム" },
	illustrator: "Nisota Niso",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "ヨガの 修行で 鍛えられた サイコパワーで 相手の 動きを 予測することが できるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "アサナン" },

	attacks: [
		{
			name: { ja: "ヨガパワー" },
			cost: ["Psychic"],
			effect: { ja: "ダメカン3個を、相手のポケモンに好きなようにのせる。" },
		},
		{
			name: { ja: "ガッツファイト" },
			damage: 140,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735194 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [308],
}

export default card
