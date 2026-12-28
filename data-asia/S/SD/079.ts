import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "チルタリス" },
	illustrator: "Taira Akitsu",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "晴れた日 綿雲に まぎれながら 大空を 自由に 飛び回り 美しい ソプラノで 歌う。" },
	stage: "Stage1",
	evolveFrom: { ja: "チルット" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "きせきのまもり" },
			effect: { ja: "このポケモンは、相手の「ポケモンV・GX」からワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "スピードひこう" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482089,
				tcgplayer: 594986,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [334],
}

export default card
