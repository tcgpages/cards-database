import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ピクシー" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "妖精の 仲間で めったに 人前に 出てこない。 気配を 感じて すぐに 逃げてしまうようだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピッピ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "つきのめぐみ" },
			effect: { ja: "自分の番に1回使える。超エネルギーがついている自分のバトルポケモンのHPを「20」回復し、特殊状態も1つ回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "マジカルショット" },
			damage: 80,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571922 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [36],
}

export default card
